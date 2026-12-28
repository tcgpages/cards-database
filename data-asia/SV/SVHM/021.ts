import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "弗圖博士的劇本",
		th: "แผนการของศาสตราจารย์ฟูทูร์",
		id: "Skenario Profesor Futu"
	},

	illustrator: "hncl",
	category: "Trainer",

	effect: {
		'zh-tw': "選擇1隻自己的場上寶可夢，放回手牌。（寶可夢以外的卡全部丟棄。）",
		th: "เลือกโปเกมอนบนกระดานฝ่ายเรา 1 ตัว นำกลับขึ้นมือ (ทิ้งการ์ดทุกใบที่ไม่ใช่โปเกมอนที่ตำแหน่งทิ้งการ์ด)",
		id: "Pilih 1 Pokémon di Arena sendiri, lalu kembalikan ke Kartu Pegangan. (Buang semua kartu selain Pokémon ke Trash.)"
	},

	trainerType: "Supporter",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "カウンターキャッチャー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分のサイドの残り枚数が、相手のサイドの残り枚数より多いときにしか使えない。\n相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 752339 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export const localized = { ja }
export default card