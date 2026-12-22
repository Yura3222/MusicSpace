import React, { useState } from "react"

export const useInput = (InitialValue: any) => {
      const [value, setValue] = useState(InitialValue)

      const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          setValue(e.target.value)
      }

      return {
        value, onChange
      }
}