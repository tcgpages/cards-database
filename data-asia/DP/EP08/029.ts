import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ムックル" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "ふだんは むれで くらしているが １ぴきに なると めだたなくなる。なきごえが とても やかましい。" },
	stage: "Basic",
	level: "10",

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690710,
				tcgplayer: 609380,
			},
		},
	],
	rarity: "None",
	dexId: [396],
}

export default card
