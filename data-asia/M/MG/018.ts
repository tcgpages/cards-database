import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ダストダス" },
	illustrator: "OKUBO",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "左腕で 相手を 絞めつけて 口から 吐き出す 悪臭の 毒ガスで とどめを 刺すのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤブクロン" },

	attacks: [
		{
			name: { ja: "ガスでつつむ" },
			damage: 40,
			cost: ["Darkness"],
		},
		{
			name: { ja: "ダストシュート" },
			damage: 120,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732906 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [569],
}

export default card
