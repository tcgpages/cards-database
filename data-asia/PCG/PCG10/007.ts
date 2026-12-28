import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "こわいかお" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使うことができず、にげるもできない。" },
		},
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765682,
				tcgplayer: 609246,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765682 },
		},
	],
	rarity: "Uncommon",
	dexId: [5],
}

export default card
