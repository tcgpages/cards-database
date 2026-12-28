import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン四" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Basic",
	level: 54,

	attacks: [
		{
			name: { ja: "ハンドリフレッシュ" },
			cost: [],
			effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の手札をすべて山札にもどし、山札を切る。その後、それぞれの山札から、カードを4枚まで引く。（カードを引くのは自分から。）" },
		},
		{
			name: { ja: "しっぺがえし" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のサイドの枚数が1枚なら、50ダメージを追加し、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [{ type: "Fire", value: "-20" }],

	retreat: 3,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608767 },
		},
	],
	rarity: "None",
	dexId: [437],
	suffix: "SP",
}

export default card
