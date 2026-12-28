import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ヌマクロー" },
	level: 60,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ルートプロテクター" },
			effect: { ja: "このポケモンが受ける、相手の「進化していないポケモン」のワザのダメージは、「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひきずりだす" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、ダメージを与える前に、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替えてよい（新しく出てきたポケモンにダメージを与える）。" },
		},
		{
			name: { ja: "おしたおす" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の闘エネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677568,
				tcgplayer: 607410,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677568 },
		},
	],
	rarity: "Holo Rare",
	dexId: [260],
}

export default card
