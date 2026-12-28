import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "勝利を もたらす ポケモン。 ビクティニを 連れた トレーナーは どんな 勝負にも 勝てるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビクトリーサイン" },
			cost: ["Fire"],
			effect: { ja: "自分の山札にある、それぞれちがうタイプの基本エネルギーを2枚まで、自分のポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598417,
				cardmarket: 471034,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [494],
}

export default card
