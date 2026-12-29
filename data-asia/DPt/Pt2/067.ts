import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "トリデプスGL" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "はねかえす" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "どっかんアタック" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678147,
				tcgplayer: 607169,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678147 },
		},
	],
	rarity: "Holo Rare",
	dexId: [411],
	suffix: "SP",
}

export default card
