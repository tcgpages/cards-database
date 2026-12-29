import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ムクホークFB" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "ふきとばし" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677631,
				tcgplayer: 607409,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 677631,
				tcgplayer: 607409,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [398],
	suffix: "SP",
}

export default card
