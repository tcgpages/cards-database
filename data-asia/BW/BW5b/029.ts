import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ギガイアス" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "体に 生えた オレンジ色の 結晶で 太陽光線を 吸収した エネルギーを 体内で 増幅させ 口から 撃ち出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガントル" },

	attacks: [
		{
			name: { ja: "リベンジほう" },
			damage: "10+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "とつげき" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569103,
				tcgplayer: 601518,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569103 },
		},
	],
	rarity: "Rare",
	dexId: [526],
}

export default card
