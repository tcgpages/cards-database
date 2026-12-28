import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: { ja: "発達した ４本の 腕は ２秒間に １０００発の パンチを くりだすことができる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },
	level: 67,

	abilities: [
		{
			type: "Ability",
			name: { ja: "はんげき" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちきゅうなげ" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562513,
				tcgplayer: 606116,
			},
		},
	],
	rarity: "Rare",
	dexId: [68],
}

export default card
