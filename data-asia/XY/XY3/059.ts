import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ガチゴラス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "分厚い 鉄板を 紙のように かみちぎる おおあごで 古代の 世界では 無敵を 誇った。" },
	stage: "Stage1",
	evolveFrom: { ja: "チゴラス" },

	attacks: [
		{
			name: { ja: "くいやぶる" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに特殊エネルギーがついているなら、90ダメージを追加。" },
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 150,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564114,
				tcgplayer: 603537,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564114 },
		},
	],
	rarity: "Uncommon",
	dexId: [697],
}

export default card
