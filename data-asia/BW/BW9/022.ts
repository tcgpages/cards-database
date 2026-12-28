import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アバゴーラ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "発達した 前足で 相手を ひっぱたき 気絶させると カラや ホネまで まるごと かみくだいた。" },
	stage: "Stage1",
	evolveFrom: { ja: "プロトーガ" },

	attacks: [
		{
			name: { ja: "かせきがため" },
			damage: "50+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札から、名前に「化石」とつく「グッズ」を1枚選び、トラッシュしてよい。その場合、50ダメージを追加。" },
		},
		{
			name: { ja: "たきのぼり" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567534,
				tcgplayer: 602711,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567534,
				tcgplayer: 602711,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [565],
}

export default card
