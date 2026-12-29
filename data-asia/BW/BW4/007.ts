import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "アギルダー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "体が 乾くと 弱ってしまう。 薄い 膜を 何重も 巻いて 乾燥を 防いでいるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョボマキ" },

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "なぐってドロン" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとマヒにする。このポケモンと、ついているすべてのカードを、自分の山札にもどす。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569240,
				tcgplayer: 601359,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [617],
}

export default card
