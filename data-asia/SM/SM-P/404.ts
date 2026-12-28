import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオン" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "水蒸気を 噴き出して 自分の 姿を 濃霧で 隠す。 人の 立ち入らない 山に 住むという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フレアスターター" },
			cost: ["Fire"],
			effect: {
				ja: "自分の山札にある炎エネルギーを1枚、自分のポケモンにつける。そして山札を切る。後攻プレイヤーの最初の番に使ったなら、つけられる枚数は3枚までになり、自分のポケモンに好きなようにつけられる。",
			},
		},
		{
			name: { ja: "こうねつばくは" },
			damage: "50+",
			cost: ["Fire", "Fire"],
			effect: { ja: "自分の場に炎エネルギーが4個以上あるなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598481,
				cardmarket: 471654,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [721],
}

export default card
