import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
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
			name: { ja: "プラスイオン" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
		{
			name: { ja: "ボディーボルト" },
			cost: ["Lightning", "Lightning"],
			effect: { ja: "ポケボディーを持っている相手のポケモン1匹に、30ダメージ。" },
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
				tcgplayer: 613904,
				cardmarket: 570931,
			},
		},
	],
	rarity: "Promo",
	dexId: [311],
}

export default card
