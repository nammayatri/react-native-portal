import React , { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { nanoid } from 'nanoid/non-secure';
import { usePortal } from '../../hooks/usePortal';
import type { PortalProps } from './types';
import { Modal } from 'react-native';

const PortalComponent = ({
  name: _providedName,
  hostName,
  handleOnMount: _providedHandleOnMount,
  handleOnUnmount: _providedHandleOnUnmount,
  handleOnUpdate: _providedHandleOnUpdate,
  contained = true,
  children,
    // modal props
    animationType = 'none',
    transparent = true,
    hardwareAccelerated,
    statusBarTranslucent,
}: PortalProps) => {
  //#region hooks
  const { addPortal: addUpdatePortal, removePortal } = usePortal(hostName);
  //#endregion

  //#region variables
  const name = useMemo(() => _providedName || nanoid(), [_providedName]);
  //#endregion

  //#region refs
  const handleOnMountRef = useRef<Function>();
  const handleOnUnmountRef = useRef<Function>();
  const handleOnUpdateRef = useRef<Function>();
  //#endregion

  //#region callbacks
  const handleOnMount = useCallback(() => {
    if (!contained) {
      if (_providedHandleOnMount) {
        _providedHandleOnMount(() => {})
      }
      return
    }
    if (_providedHandleOnMount) {
      _providedHandleOnMount(() => addUpdatePortal(name, children));
    } else {
      addUpdatePortal(name, children);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_providedHandleOnMount, addUpdatePortal, contained]);
  handleOnMountRef.current = handleOnMount;

  const handleOnUnmount = useCallback(() => {
    if (!contained) {
      if (_providedHandleOnUnmount) {
        _providedHandleOnUnmount(() => {})
      }
      return
    }
    if (_providedHandleOnUnmount) {
      _providedHandleOnUnmount(() => removePortal(name));
    } else {
      removePortal(name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_providedHandleOnUnmount, removePortal, contained]);
  handleOnUnmountRef.current = handleOnUnmount;

  const handleOnUpdate = useCallback(() => {
    if (!contained) {
      if (_providedHandleOnUpdate) {
        _providedHandleOnUpdate(() => {});
      }
      return
    }
    if (_providedHandleOnUpdate) {
      _providedHandleOnUpdate(() => addUpdatePortal(name, children));
    } else {
      addUpdatePortal(name, children);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_providedHandleOnUpdate, addUpdatePortal, children, contained]);
  handleOnUpdateRef.current = handleOnUpdate;
  //#endregion

  //#region effects
  useEffect(() => {
    handleOnMountRef.current?.();
    return () => {
      handleOnUnmountRef.current?.();

      // remove callbacks refs
      handleOnMountRef.current = undefined;
      handleOnUnmountRef.current = undefined;
      handleOnUpdateRef.current = undefined;
    };
  }, []);
  useEffect(() => {
    if (!contained) {
      return;
    }
    handleOnUpdateRef.current?.();
  }, [children]);
  //#endregion

  //#region render
  if (contained) {
    return null;
  }

  return (
    <Modal
      animationType={animationType}
      transparent={transparent}
      hardwareAccelerated={hardwareAccelerated}
      statusBarTranslucent={statusBarTranslucent}
    >
      {children}
    </Modal>
  );
  //#endregion
};

export const Portal = memo(PortalComponent);
Portal.displayName = 'Portal';
