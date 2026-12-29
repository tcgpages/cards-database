import { Card } from "../../../interfaces"
import Set from "../neo3"

const card: Card = {
	set: Set,
	name: {
		ja: "アンノーン[K]",
	},

	rarity: "Common",
	category: "Pokemon",
	dexId: [201],
	hp: 40,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			name: {
				ja: "KEEP[キープ]",
			},
			effect: {
				ja: "対戦相手の攻撃、ポケモンのパワー、トレーナーカードは、名前が付けられていないポケモンからエネルギーカードを捨てることはできません。 <em>（他の効果はまだ発生します。）</em>",
			},
			type: "Pokemon Power",
		}],

	attacks: [
		{
			cost: ["Psychic"],
			name: {
				ja: "隠された力",
			},
			damage: 10,
		},
	],

	retreat: 1,

	variants: [
		{
			type: "normal",
		},
	],
};

export default card
