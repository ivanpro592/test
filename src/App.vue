<script setup>
import { ref } from 'vue'
import { darkTheme } from 'naive-ui'

const theme = ref(null)
const changeTheme = () => {
	theme ? darkTheme : null
}
</script>

<template>
	<n-config-provider :theme="theme">
		<n-card>
			<n-space>
				<n-button @click="theme = darkTheme"> Dark </n-button>
				<n-button @click="theme = null"> Light </n-button>
			</n-space>
		</n-card>
	</n-config-provider>
</template>

<style scoped></style>
