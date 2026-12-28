import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "デオキシス ノーマルフォルム" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "いんせきに ふちゃくしていた うちゅうウイルスの ＤＮＡが へんいして うまれた ポケモン。" },
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フォルムチェンジ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から「デオキシス」を1枚選び、このポケモンと入れ替える（ついているカード、ダメージカウンター、受けている特殊状態・効果などは、すべてそのままで、このポケモンは、入れ替えたカードのポケモンになる）。その後、このカードを自分の山札にもどし、山札を切る。この番に、すでに別の「フォルムチェンジ」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エナジークラッシュ" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の場のエネルギーの合計×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698374,
				tcgplayer: 606959,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698374,
				tcgplayer: 606959,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [386],
}

export default card
