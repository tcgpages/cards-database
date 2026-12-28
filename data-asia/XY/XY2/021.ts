import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "大きな 氷を キバで 砕く。 厚い 脂肪は 寒さだけでなく 敵の 攻撃も はね返す。" },
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },

	attacks: [
		{
			name: { ja: "こなゆき" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "おおきなキバ" },
			damage: "120-",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564324,
				tcgplayer: 603414,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564324 },
		},
	],
	rarity: "Uncommon",
	dexId: [365],
}

export default card
