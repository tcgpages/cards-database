import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "大きな 氷を キバで 砕く。 厚い 脂肪は 寒さだけでなく 敵の 攻撃も はね返す。" },
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "こおりづけ" },
			damage: 60,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをマヒにする。次の自分の番、このポケモンは「こおりづけ」を使えない。" },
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
				cardmarket: 569088,
				tcgplayer: 601545,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569088,
				tcgplayer: 601545,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [365],
}

export default card
