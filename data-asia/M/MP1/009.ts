import { Card } from "../../../interfaces"
import Set from "../MP1"

const card: Card = {
	set: Set,
	name: { ja: "パルスワン" },
	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "電気を つくって 脚に 送り  走りを アシスト。 三日三晩  休まず 走れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンパチ" },

	attacks: [
		{
			name: { ja: "そうでんダッシュ" },
			damage: 50,
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「基本雷エネルギー」を2枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 677300 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [836],
}

export default card
