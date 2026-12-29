import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "ひかりを くっせつさせる うもうで ぜんしんを つつみこみ すがたを みえなくする のうりょくを もつ。" },
	stage: "Basic",
	level: 45,

	attacks: [
		{
			name: { ja: "きせきのひかり" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とり、特殊状態をすべて回復させる。" },
		},
		{
			name: { ja: "ミストボール" },
			damage: 80,
			cost: ["Fire", "Water", "Colorless"],
			effect: { ja: "自分の炎エネルギーと水エネルギーを、それぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698649,
				tcgplayer: 606849,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698649,
				tcgplayer: 606849,
			},
		},
	],
	rarity: "Rare",
	dexId: [380],
}

export default card
