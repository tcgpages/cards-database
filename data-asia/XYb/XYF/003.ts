import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダックBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],
	stage: "BREAK",
	evolveFrom: { ja: "ゴルダック" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハイパートランス" },
			effect: { ja: "自分の場のポケモンについている基本エネルギーを1個選び、自分の別のポケモンにつけ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563239,
				tcgplayer: 605369,
			},
		},
	],
	rarity: "None",
	dexId: [55],
}

export default card
