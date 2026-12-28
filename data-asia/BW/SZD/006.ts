import { Card } from "../../../interfaces"
import Set from "../SZD"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "怒ったときに 口から 吹き出す 炎には 毒素も 混じっていて やけどになると いつまでも うずく。" },
	stage: "Stage1",
	evolveFrom: { ja: "デルビル" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Darkness"],
		},
		{
			name: { ja: "ほのおのキバ" },
			damage: 70,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568981 },
		},
	],
	rarity: "None",
	dexId: [229],
}

export default card
