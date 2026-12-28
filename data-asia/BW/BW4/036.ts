import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ココロモリ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "オスが メスに 求愛するとき 発する 超音波を 浴びると とても 楽しい 気分になる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コロモリ" },

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 30,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ファットサウンド" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×10ダメージを、相手のポケモン全員に、それぞれ与える。[ベンチへのダメージは弱点・抵抗力の計算をしない。]" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569269,
				tcgplayer: 601420,
			},
		},
	],
	rarity: "Common",
	dexId: [528],
}

export default card
