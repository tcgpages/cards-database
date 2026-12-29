import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "からだから でている じりょくと ちじょうの じりょくを はんぱつさせて そらに うかぶのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきたおし" },
			damage: 10,
			cost: ["Metal"],
		},
		{
			name: { ja: "シングルスマッシュ" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669053,
				tcgplayer: 608845,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669053 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669053 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669053 },
		},
	],
	rarity: "Common",
	dexId: [374],
}

export default card
