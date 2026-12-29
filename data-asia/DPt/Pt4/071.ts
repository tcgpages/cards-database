import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },
	level: 68,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "マウントアクセル" },
			effect: {
				ja: "自分の番に1回使える。自分の山札の一番上のカードをオモテにする。そのカードが「基本エネルギー」なら、自分のポケモンにつける。「基本エネルギー」でないなら、そのカードをトラッシュ。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "つきぬける" },
			damage: 50,
			cost: ["Fire", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676221,
				tcgplayer: 607715,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676221,
				tcgplayer: 607715,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [373],
}

export default card
