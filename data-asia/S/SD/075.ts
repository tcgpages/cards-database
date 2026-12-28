import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "イーブイV" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 190,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "バディブレイブ" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "この番、手札からサポートを出して使っていたなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 482069 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [133],
}

export default card
