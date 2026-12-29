import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "レックウザVMAX" },
	illustrator: "PLANETA Mochizuki",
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
			thirdParty: { tcgplayer: 569494 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [384],
}

export default card
