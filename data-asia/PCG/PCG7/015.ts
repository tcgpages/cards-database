import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG7"

const card: Card = {
	set: Set,
	name: {
		ja: "レックウザδ-デルタ種",
	},

	rarity: "Holo Rare",
	category: "Pokemon",
	dexId: [384],
	hp: 80,
	types: ["Water"],
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: {
				ja: "ハイドロバリア",
			},
			effect: {
				ja: "RayquazaにHolon Energy Cardsが付いている限り、それぞれのWaterPokéMonには弱点はありません。",
			},
		}],

	attacks: [
		{
			cost: ["Colorless"],
			name: {
				ja: "デルタ検索",
			},
			effect: {
				ja: "デッキを検索してホロンエネルギーカードを探して、レイカザに添付してください。その後、デッキをシャッフルします。",
			},
		},
		{
			cost: ["Water", "Metal", "Colorless", "Colorless"],
			name: {
				ja: "オゾンフレア",
			},
			damage: 60,
		},
	],

	retreat: 2,

	variants: [
		{
			type: "normal",
			subtype: "unlimited",
		},
		{
			type: "normal",
			stamp: ["1st edition"],
		},
	],
};

export default card
