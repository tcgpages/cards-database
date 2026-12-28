import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ファイアロー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "獲物に 襲いかかるときの スピードは 時速５００キロ。 強烈な キックで しとめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヒノヤコマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はやてのつばさ" },
			effect: { ja: "対戦準備でポケモンをバトル場に出すとき、このカードが手札にあるなら、ウラにしてバトル場に出してよい。" },
		},
	],

	attacks: [
		{
			name: { ja: "エアロブリッツ" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562666,
				tcgplayer: 603256,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562666 },
		},
	],
	rarity: "Uncommon",
	dexId: [663],
}

export default card
