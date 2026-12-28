import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "バタフリー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "大きな 眼を よく 観察すると 実は 小さな 眼が 無数に 集まって できているのが わかる。" },
	stage: "Stage2",
	evolveFrom: { ja: "トランセル" },

	attacks: [
		{
			name: { ja: "バイバイヒーリング" },
			cost: ["Grass"],
			effect: { ja: "自分のポケモン全員のHPを、すべて回復する。このポケモンと、ついているすべてのカードを、自分の山札にもどして切る。" },
		},
		{
			name: { ja: "しびれごな" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598188,
				cardmarket: 468944,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [12],
}

export default card
