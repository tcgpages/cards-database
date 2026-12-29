import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "アップリュー",
		'zh-tw': "蘋裹龍"
	},

	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: {
		ja: "りんごの 皮の 翼で 飛んで 強酸性の 唾液を 飛ばす。 りんごの 形に 変形する。",
		'zh-tw': "會用蘋果皮的翅膀飛翔，並吐出強酸性的唾液。能變成蘋果的形狀。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "きょうさんねんえき",
			'zh-tw': "強酸黏液"
		},

		effect: {
			ja: "相手の場の特性を持つポケモンの数×50ダメージ。",
			'zh-tw': "造成對手場上擁有特性的寶可夢的數量×50點傷害。"
		},

		damage: "50×",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "とうしのタックル",
			'zh-tw': "鬥志衝撞"
		},

		effect: {
			ja: "相手のバトルポケモンが「ポケモンV」なら、80ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【V】」，則增加80點傷害。"
		},

		damage: "80+",
		cost: ["Grass", "Fire"]
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "カジッチュ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569462 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [841]
}

export default card