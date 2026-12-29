import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "発光体の 点滅を 見つめた 相手は 目が くらみ 戦う 気持ちが なくなってしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564571,
				tcgplayer: 606201,
			},
		},
	],
	rarity: "None",
	dexId: [686],
}

export default card
