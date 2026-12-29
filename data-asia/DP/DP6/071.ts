import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Basic",
	level: 72,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ときをもどす" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分のトラッシュの「ポケモン（ポケモンLV.Xはのぞく）」または「基本エネルギー」を合計3枚まで選び、相手プレイヤーに見せる。その後、選んだカードを好きな順番にして、自分の山札の上にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "じくうおうだん" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "自分の手札が7枚になるように、自分の山札からカードを引く。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690630,
				tcgplayer: 608129,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690630,
				tcgplayer: 608129,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [483],
}

export default card
