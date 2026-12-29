import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "サマヨール" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "体の 中で 燃えている 人魂を のぞきこむと 魂を 吸い取られてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨマワル" },

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "のろいのしずく" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "ダメカン4個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564337,
				tcgplayer: 603343,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564337 },
		},
	],
	rarity: "Common",
	dexId: [356],
}

export default card
