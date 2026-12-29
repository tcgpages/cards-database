import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "メルトホーン" },
			cost: ["Fire"],
			effect: { ja: "相手の山札を上から2枚トラッシュする。" },
		},
		{
			name: { ja: "グランドフレイム" },
			damage: 50,
			cost: ["Fire", "Fire"],
			effect: { ja: "自分のトラッシュから炎エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563392,
				tcgplayer: 604083,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563392,
				tcgplayer: 604083,
			},
		},
	],
	rarity: "Double rare",
	dexId: [229],
}

export default card
