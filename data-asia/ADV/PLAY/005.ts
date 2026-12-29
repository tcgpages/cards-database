import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おうえん" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "マイナスイオン" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
		{
			name: { ja: "パワーボルト" },
			cost: ["Lightning", "Lightning"],
			effect: { ja: "ポケパワーを持っている相手のポケモン1匹に、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613903,
				cardmarket: 570932,
			},
		},
	],
	rarity: "Promo",
	dexId: [312],
}

export default card
