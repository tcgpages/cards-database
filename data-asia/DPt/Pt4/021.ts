import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "Keiko Moritsugu",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Basic",
	level: 58,

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手をやけどにする。" },
		},
		{
			name: { ja: "マグマントル" },
			damage: "60+",
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の山札のカードを上から3枚トラッシュし、その中の炎エネルギーと鋼エネルギーの枚数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676154,
				tcgplayer: 607687,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676154,
				tcgplayer: 607687,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [485],
}

export default card
