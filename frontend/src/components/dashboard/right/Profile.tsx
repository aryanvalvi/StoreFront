import React, { useState } from "react";
import { FaPlus, FaTrash, FaCheck, FaEdit, FaTimes } from "react-icons/fa";
import { toast } from "react-hot-toast";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../ReduxStore/hook/ReduxCustomHook";
import {
  changePassword,
  updateUserAddress,
  updateUserName,
} from "../../../ReduxStore/slices/dashboard/dashboardSlice";

const Profile = () => {
  const dispatch = useAppDispatch();

  // Get user data from Redux
  const userData = useAppSelector(
    (state) => state.dashboardSliceReducer.userProfile.data
  );

  // Parse address from database (format: "Label: Street, City, State - Pincode")
  const parseAddress = (addressString: any) => {
    if (!addressString) return null;

    const parts = addressString.split(":");
    const label = parts[0]?.trim() || "Home";
    const rest = parts[1] || addressString;

    const cityStateMatch = rest.match(/,\s*([^,]+),\s*([^-]+)-\s*(\d+)/);
    if (cityStateMatch) {
      const fullAddress = rest
        .substring(0, rest.indexOf(cityStateMatch[0]))
        .trim();
      return {
        id: "addr_1",
        label: label,
        fullAddress: fullAddress,
        city: cityStateMatch[1]?.trim() || "",
        state: cityStateMatch[2]?.trim() || "",
        pincode: cityStateMatch[3]?.trim() || "",
        isActive: true,
      };
    }

    // Fallback if format doesn't match
    return {
      id: "addr_1",
      label: label,
      fullAddress: rest.trim(),
      city: "",
      state: "",
      pincode: "",
      isActive: true,
    };
  };

  const [addresses, setAddresses] = useState(() => {
    const parsedAddress = parseAddress(userData?.address);
    return parsedAddress ? [parsedAddress] : [];
  });

  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(userData?.name || "");
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    label: "",
    fullAddress: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  // Update addresses when userData changes
  React.useEffect(() => {
    if (userData?.address) {
      const parsedAddress = parseAddress(userData.address);
      if (parsedAddress) {
        setAddresses([parsedAddress]);
      }
    }
  }, [userData?.address]);

  // Handle name update
  const handleNameUpdate = async () => {
    if (!newName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    const loadingToast = toast.loading("Updating name...");

    try {
      await dispatch(updateUserName(newName)).unwrap();
      setEditingName(false);
      toast.success("Name updated successfully", { id: loadingToast });
    } catch (error: unknown) {
      const msg =
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Failed to update name";

      toast.error(msg, { id: loadingToast });
    }
  };

  // Handle address form input - FIXED: Prevent form submission
  const handleAddressFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    e.preventDefault(); // Prevent any default behavior
    setAddressForm({ ...addressForm, [e.target.name]: e.target.value });
  };

  // Open modal for adding new address
  const openAddAddressModal = () => {
    setAddressForm({
      label: "",
      fullAddress: "",
      city: "",
      state: "",
      pincode: "",
    });
    setEditingAddressId(null);
    setShowAddressModal(true);
  };

  // Open modal for editing address
  const openEditAddressModal = (address: any) => {
    setAddressForm({
      label: address.label,
      fullAddress: address.fullAddress,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });
    setEditingAddressId(address.id);
    setShowAddressModal(true);
  };

  // Close modal
  const closeAddressModal = () => {
    setShowAddressModal(false);
    setEditingAddressId(null);
    setAddressForm({
      label: "",
      fullAddress: "",
      city: "",
      state: "",
      pincode: "",
    });
  };

  // Add or update address
  const handleSaveAddress = async () => {
    if (
      !addressForm.label ||
      !addressForm.fullAddress ||
      !addressForm.city ||
      !addressForm.state ||
      !addressForm.pincode
    ) {
      toast.error("Please fill all address fields");
      return;
    }

    const fullAddress = `${addressForm.label}: ${addressForm.fullAddress}, ${addressForm.city}, ${addressForm.state} - ${addressForm.pincode}`;

    const loadingToast = toast.loading("Saving address...");

    try {
      await dispatch(updateUserAddress(fullAddress)).unwrap();
      toast.success("Address saved successfully", { id: loadingToast });

      // Update local state if needed
      if (editingAddressId) {
        setAddresses(
          addresses.map((addr) =>
            addr.id === editingAddressId ? { ...addr, ...addressForm } : addr
          )
        );
      } else {
        const newAddress = {
          id: `addr_${Date.now()}`,
          ...addressForm,
          isActive: addresses.length === 0,
        };
        setAddresses([...addresses, newAddress]);
      }

      closeAddressModal();
    } catch (error: unknown) {
      const msg =
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Failed to save address";

      toast.error(msg, { id: loadingToast });
    }
  };

  // Delete address
  const handleDeleteAddress = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    const loadingToast = toast.loading("Deleting address...");

    try {
      await dispatch(updateUserAddress("")).unwrap();
      setAddresses([]);
      toast.success("Address deleted successfully", { id: loadingToast });
    } catch (error: unknown) {
      const msg =
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Failed to delete address";

      toast.error(msg, { id: loadingToast });
    }
  };

  // Set active address (only relevant if you have multiple addresses)
  const handleSetActiveAddress = (addressId: any) => {
    console.log("Setting active address:", addressId);
  };

  // Handle password change
  const handlePasswordChange = async () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      toast.error("Please fill all password fields");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      toast.error("New passwords do not match");
      return;
    }

    const loadingToast = toast.loading("Changing password...");

    try {
      await dispatch(
        changePassword({
          currentPassword: passwords.current,
          newPassword: passwords.new,
        })
      ).unwrap();
      setPasswords({ current: "", new: "", confirm: "" });
      toast.success("Password changed successfully", { id: loadingToast });
    } catch (error: unknown) {
      const msg =
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Failed to change password";

      toast.error(msg, { id: loadingToast });
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 px-3 sm:px-0">
      <h2 className="text-xl sm:text-2xl font-bold text-teal-800">
        Profile Settings
      </h2>

      {/* Personal Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-4 text-teal-800">
          Personal Information
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={editingName ? newName : userData?.name || ""}
                onChange={(e) => setNewName(e.target.value)}
                disabled={!editingName}
                className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-100"
              />
              {editingName ? (
                <div className="flex gap-2">
                  <button
                    onClick={handleNameUpdate}
                    className="flex-1 sm:flex-none px-4 py-2 text-sm bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditingName(false);
                      setNewName(userData?.name || "");
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setEditingName(true)}
                  className="px-4 py-2 text-sm bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors flex items-center justify-center gap-2"
                >
                  <FaEdit /> Edit
                </button>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={userData?.email || ""}
              disabled
              className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1">
              Email cannot be changed
            </p>
          </div>
        </div>
      </div>

      {/* Shipping Addresses */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-teal-800">
            Shipping Addresses
          </h3>
          <button
            onClick={openAddAddressModal}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors text-sm"
          >
            <FaPlus /> Add Address
          </button>
        </div>

        {/* Address List */}
        <div className="space-y-3">
          {addresses.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p className="text-sm sm:text-base">No address saved yet</p>
              <p className="text-xs sm:text-sm mt-2">
                Click "Add Address" to add your shipping address
              </p>
            </div>
          ) : (
            addresses.map((address) => (
              <div
                key={address.id}
                className={`p-3 sm:p-4 border rounded-lg transition-colors ${
                  address.isActive
                    ? "border-teal-500 bg-teal-50"
                    : "border-gray-200 hover:border-teal-300"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-sm sm:text-base text-gray-900">
                        {address.label}
                      </h4>
                      {address.isActive && (
                        <span className="flex items-center gap-1 px-2 py-1 bg-teal-700 text-white text-xs rounded-full">
                          <FaCheck size={10} /> Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {address.fullAddress}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {address.city}, {address.state} - {address.pincode}
                    </p>
                  </div>
                  <div className="flex gap-2 self-end sm:self-start">
                    {!address.isActive && (
                      <button
                        onClick={() => handleSetActiveAddress(address.id)}
                        className="px-3 py-1 text-xs sm:text-sm border border-teal-700 text-teal-700 rounded-lg hover:bg-teal-700 hover:text-white transition-colors"
                      >
                        Set Active
                      </button>
                    )}
                    <button
                      onClick={() => openEditAddressModal(address)}
                      className="px-3 py-1 text-xs sm:text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteAddress()}
                      className="px-3 py-1 text-xs sm:text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold mb-4 text-teal-800">
          Security
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>
            <input
              type="password"
              value={passwords.current}
              onChange={(e) =>
                setPasswords({ ...passwords, current: e.target.value })
              }
              className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <input
              type="password"
              value={passwords.new}
              onChange={(e) =>
                setPasswords({ ...passwords, new: e.target.value })
              }
              className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords({ ...passwords, confirm: e.target.value })
              }
              className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handlePasswordChange}
            className="w-full px-6 py-3 text-sm sm:text-base bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors font-medium"
          >
            Change Password
          </button>
        </div>
      </div>

      {/* Address Modal - FIXED: Added better mobile responsiveness */}
      {showAddressModal && (
        <div
          className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-3 sm:p-4"
          onClick={(e) => {
            // Close modal when clicking outside
            if (e.target === e.currentTarget) {
              closeAddressModal();
            }
          }}
        >
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between rounded-t-xl sm:rounded-t-2xl">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                {editingAddressId ? "Edit Address" : "Add New Address"}
              </h3>
              <button
                onClick={closeAddressModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FaTimes size={20} className="sm:w-6 sm:h-6" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Label <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="label"
                  value={addressForm.label}
                  onChange={handleAddressFormChange}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="e.g., Home, Office, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="fullAddress"
                  value={addressForm.fullAddress}
                  onChange={handleAddressFormChange}
                  rows={3}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Street address, apartment, suite, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={addressForm.city}
                  onChange={handleAddressFormChange}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Mumbai"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  value={addressForm.state}
                  onChange={handleAddressFormChange}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Maharashtra"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pincode <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={addressForm.pincode}
                  onChange={handleAddressFormChange}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="400001"
                  maxLength={6}
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-4 sm:px-6 py-3 sm:py-4 flex gap-2 sm:gap-3 border-t border-gray-200 rounded-b-xl sm:rounded-b-2xl">
              <button
                onClick={handleSaveAddress}
                className="flex-1 px-4 py-2 sm:py-3 text-sm sm:text-base bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors font-medium"
              >
                {editingAddressId ? "Update" : "Add"}
              </button>
              <button
                onClick={closeAddressModal}
                className="flex-1 px-4 py-2 sm:py-3 text-sm sm:text-base bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
