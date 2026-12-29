import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "レックウザVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Dragon"],
	stage: "VMAX",
	evolveFrom: { ja: "レックウザV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "そうくうのはどう" },
			effect: { ja: "自分の番に1回使える。自分の手札をすべてトラッシュし、山札を3枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "ダイバースト" },
			damage: "20+",
			cost: ["Fire", "Lightning"],
			effect: { ja: "このポケモンについている炎または雷タイプのどちらかの基本エネルギーを好きなだけトラッシュし、その枚数×80ダメージ追加。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681843,
				tcgplayer: 594005,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [384],
}

export default card
