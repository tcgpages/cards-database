import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	attacks: [
		{
			name: { ja: "すなじごく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "りゅうのいぶき" },
			damage: 80,
			cost: ["Grass", "Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613602,
				cardmarket: 571020,
			},
		},
	],
	rarity: "Promo",
	dexId: [330],
}

export default card
