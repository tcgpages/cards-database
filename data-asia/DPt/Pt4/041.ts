import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },
	level: 31,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かくしどく" },
			effect: { ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "とびだすベロ" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676174,
				tcgplayer: 607686,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676174 },
		},
	],
	rarity: "Uncommon",
	dexId: [93],
}

export default card
