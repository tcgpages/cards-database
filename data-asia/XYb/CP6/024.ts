import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニョロゾ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "２本の 足は 発達しており 地上で 暮らせるのに なぜか 水中 生活が 好き。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニョロモ" },
	level: 28,

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けたポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "50×",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562480,
				tcgplayer: 606148,
			},
		},
	],
	rarity: "Common",
	dexId: [61],
}

export default card
