import { Card } from "../../../interfaces"
import Set from "../Y30"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "発光体の 点滅を 見つめた 相手は 目が くらみ 戦う 気持ちが なくなってしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "つらぬく" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564398,
				tcgplayer: 605451,
			},
		},
	],
	rarity: "None",
	dexId: [686],
}

export default card
