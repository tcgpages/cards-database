import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "光の 点滅で 襲ってきた 敵の 戦意を なくしてしまう。 その すきに 姿を くらますのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すみをはく" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598338,
				cardmarket: 469864,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [686],
}

export default card
