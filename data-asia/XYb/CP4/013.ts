import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ハリボーグ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "体を 覆う 頑丈な 殻が 敵の 攻撃を 弾き返し 鋭い トゲで 反撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハリマロン" },

	attacks: [
		{
			name: { ja: "まるまる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "ウッドハンマー" },
			damage: 70,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562690,
				tcgplayer: 605510,
			},
		},
	],
	rarity: "None",
	dexId: [651],
}

export default card
