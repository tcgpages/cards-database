import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "光の 点滅で 襲ってきた 敵の 戦意を なくしてしまう。 その すきに 姿を くらますのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すみをはく" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563557,
				tcgplayer: 603936,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563557,
				tcgplayer: 603936,
			},
		},
	],
	rarity: "Common",
	dexId: [686],
}

export default card
