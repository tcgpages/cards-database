import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "吸い込んだ 息は 体内の 炎袋で １７００度に まで 熱せられて 炎と なる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "すなかけ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ファイヤースラッシュ" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている炎エネルギーを1個選び、トラッシュしてよい。その場合、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569241,
				tcgplayer: 601385,
			},
		},
	],
	rarity: "Common",
	dexId: [136],
}

export default card
