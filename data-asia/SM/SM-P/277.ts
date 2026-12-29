import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "昔から 火の鳥伝説として 知られる。 羽ばたくたびに 羽が 明るく 燃え上がり 美しい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ゴッドバード" },
			damage: 150,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598354,
				cardmarket: 469944,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [146],
}

export default card
