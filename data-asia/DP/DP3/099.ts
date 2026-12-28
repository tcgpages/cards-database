import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ふかい かいこうの そこで ねむる。 ルギアが はばたくと 40にち あらしが つづくと いわれている。" },
	stage: "Basic",
	level: 43,

	attacks: [
		{
			name: { ja: "ぎんのはばたき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個、相手の手札にもどす。" },
		},
		{
			name: { ja: "サイコディストラクション" },
			damage: 120,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手にエネルギーがついているなら、このワザのダメージは「40」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698882 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698882 },
		},
	],
	rarity: "Holo Rare",
	dexId: [249],
}

export default card
