import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "シビルドン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "腕の 力で 海から はい出し 水辺の 獲物に 襲いかかる。 一瞬で 海へ 引きずりこむ。" },
	stage: "Stage2",
	evolveFrom: { ja: "シビビール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーコネクト" },
			effect: { ja: "自分のベンチポケモンについている基本エネルギーを1個選び、バトルポケモンにつけ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "エレキほう" },
			damage: "80+",
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている雷エネルギーをすべてトラッシュしてよい。その場合、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563793,
				tcgplayer: 603743,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563793,
				tcgplayer: 603743,
			},
		},
	],
	rarity: "Rare",
	dexId: [604],
}

export default card
