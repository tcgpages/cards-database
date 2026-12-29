import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "シンボラー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "古代都市の 守り神。 いつも 同じルートを 巡回し 侵入者を 見張っていた。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "アイテムボックス" },
			effect: { ja: "このポケモンは、「ポケモンのどうぐ」を4枚までつけられる。（この特性がなくなったとき、自分は「ポケモンのどうぐ」を1枚になるようにトラッシュする。）" },
		},
	],

	attacks: [
		{
			name: { ja: "カッターウインド" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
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
				cardmarket: 567545,
				tcgplayer: 602770,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567545,
				tcgplayer: 602770,
			},
		},
	],
	rarity: "Rare",
	dexId: [561],
}

export default card
