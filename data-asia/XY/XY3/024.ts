import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ブロスター" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "水の 砲弾を 発射する 巨大な 腕を 持つ。 タンカーの 船体を 撃ち抜くぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウデッポウ" },

	attacks: [
		{
			name: { ja: "ぎゃくふんしゃ" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "スプラッシュキャノン" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564079,
				tcgplayer: 603449,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564079 },
		},
	],
	rarity: "Rare",
	dexId: [693],
}

export default card
