import { Card } from "../../../interfaces"
import Set from "../HXY"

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
			name: { ja: "やどりぎのタネ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
		{
			name: { ja: "ニードルアーム" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564557,
				tcgplayer: 606212,
			},
		},
	],
	rarity: "None",
	dexId: [651],
}

export default card
