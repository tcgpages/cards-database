import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "モスノウ" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ユキハミ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひょうせつのまい" },
			effect: { ja: "自分の番に何回でも使える。自分の手札から水エネルギーを1枚選び、ベンチの水ポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570267 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
	dexId: [873],
}

export default card
