import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "エレキブルFB" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "トラッシュドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札のエネルギーを2枚まで選び、トラッシュ。その後、トラッシュした枚数×2枚ぶんのカードを、自分の山札から引く。" },
		},
		{
			name: { ja: "デンキとばし" },
			damage: 40,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の雷エネルギーを1個、自分のベンチポケモンにつけ替える。（自分のベンチポケモンがいないなら、この効果はなくなる。）" },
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
				cardmarket: 677582,
				tcgplayer: 607402,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677582 },
		},
	],
	rarity: "Holo Rare",
	dexId: [466],
	suffix: "SP",
}

export default card
